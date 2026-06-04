define(function () {
  try {
    throw new Error('123');
  } catch (name) {
    console.error(name);
  }
  console.log(name);
});
