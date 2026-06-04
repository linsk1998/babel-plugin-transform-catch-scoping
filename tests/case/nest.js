define(function () {
  try {
    try {
      throw new Error('123');
    } catch (e) {
      console.error(e);
    }
  } catch (e) {
    console.error(e);
  }
});
