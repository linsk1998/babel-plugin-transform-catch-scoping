define(function () {
  var e = 1;
  try {
    throw 2;
  } catch (e) {
    console.error(e);
  }
  {
    let e = 3;
  }
});
