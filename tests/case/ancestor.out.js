var e = '123';
define(function () {
  try {
    throw new Error('123');
  } catch (_e) {
    console.error(_e);
  }
  console.log(e);
});
