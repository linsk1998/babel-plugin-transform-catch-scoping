import { declare } from "@babel/helper-plugin-utils";
import type { NodePath } from "@babel/traverse";
import type { Identifier } from "@babel/types";

export = declare(function(api, opts) {
	api.assertVersion(7);
	const t = api.types;

	/**
	 * 检测 catch 参数名是否与所属函数作用域存在命名冲突。
	 * 在 IE8 (JScript) 中，catch 的参数会泄漏到所属函数作用域中，
	 * 遮蔽同名的变量，因此需要检测并处理以下三种冲突情况：
	 *
	 * 1. 函数作用域自身声明了同名绑定
	 *    （var、function 声明、参数等）—— hasOwnBinding。
	 * 2. 祖先作用域声明的绑定在函数内被引用 —— hasBinding。
	 * 3. 函数内引用了同名的自由变量（全局变量）——
	 *    通过遍历函数体来检测。
	 */
	function hasNameConflict(
		functionScope: any,
		functionParent: NodePath,
		catchPath: NodePath,
		name: string
	): boolean {
		// 情况 1 & 2：函数或祖先作用域中存在同名绑定
		if(functionScope.hasBinding(name)) {
			return true;
		}

		// 情况 3：遍历函数体，查找 catch 子句以外的同名变量引用（自由变量引用）
		let found = false;
		functionParent.traverse({
			Identifier(innerPath: NodePath<Identifier>) {
				if(found) return; // 短路
				if(innerPath.node.name !== name) return;

				// 只关心变量引用（排除属性名、声明等非引用场景）
				if(!innerPath.isReferencedIdentifier()) return;

				// 跳过所有 catch 子句内部（包括其他 catch），
				// 以及嵌套函数边界
				let p: NodePath | null = innerPath;
				while(p) {
					if(p.isCatchClause()) return; // 在任何 catch 内部，跳过
					if(p.isFunction() && p !== functionParent) return; // 遇到嵌套函数边界，跳过
					p = p.parentPath;
				}

				found = true;
			}
		});

		return found;
	}

	return {
		name: "transform-catch-scoping",
		visitor: {
			CatchClause(path) {
				const param = path.node.param;
				if(!param || !t.isIdentifier(param)) return;

				const name = param.name;

				// 找到所属的函数作用域
				const functionParent = path.getFunctionParent();
				if(!functionParent) return;

				const functionScope = functionParent.scope;

				if(hasNameConflict(functionScope, functionParent, path, name)) {
					// 使用 Babel 内置的 generateUid 生成不冲突的新名字
					const newName = functionScope.generateUid(name);
					path.scope.rename(name, newName);
				}

				// 将新名字注册到函数作用域中，
				// 这样其他插件（如 @babel/plugin-transform-block-scoping）
				// 生成的变量会自动避开这个名字。
				functionScope.registerBinding("param", path.get("param"));
			}
		}
	};
});
