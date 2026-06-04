define(function () {
  try {
    try {
      throw new Error('123');
    } catch (e) {
      console.error(e);
    }
  } catch (_e) {
    console.error(_e);
  }
});
