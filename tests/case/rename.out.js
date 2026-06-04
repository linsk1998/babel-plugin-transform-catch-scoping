define(function () {
  var e = '123';
  var _e = '456';
  try {
    throw new Error('123');
  } catch (_e2) {
    console.error(_e2);
  }
  console.log(e);
  console.log(_e);
});
