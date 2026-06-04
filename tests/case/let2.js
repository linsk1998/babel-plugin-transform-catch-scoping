define(function () {
  var e = 1;
  try {
    throw 2;
  } catch (_e) {
    console.error(_e);
  }
  {
    let e = 3;
  }
});
