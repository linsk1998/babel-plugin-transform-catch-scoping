define(function () {
  var o = {};
  try {
    throw new Error('123');
  } catch (e) {
    console.error(e);
  }
  console.log(o.e);
});
define(function () {
  var o = {
    name
  };
  try {
    throw new Error('123');
  } catch (_name) {
    console.error(_name);
  }
});
