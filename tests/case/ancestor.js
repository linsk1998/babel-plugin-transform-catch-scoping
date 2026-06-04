var e = '123';
define(function () {
  try {
    throw new Error('123');
  } catch (e) {
    console.error(e);
  }
  console.log(e);
});
