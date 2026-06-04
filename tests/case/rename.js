define(function () {
  var e = '123';
  var _e = '456';
  try {
    throw new Error('123');
  } catch (e) {
    console.error(e);
  }
  console.log(e);
  console.log(_e);
});
