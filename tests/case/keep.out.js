define(function () {
  try {
    foo();
  } catch (e) {
    console.error(e);
  }
  function foo() {
    var e = '123';
    console.log(e);
  }
});
