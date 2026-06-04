define(function () {
  try {
    throw new Error('123');
  } catch (_name) {
    console.error(_name);
  }
  console.log(name);
});
