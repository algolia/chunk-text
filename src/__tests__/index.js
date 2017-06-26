import chunk from '../index';

it('should throw an error if no text is provided or invalid type.', () => {
  expect(() => {
    chunk();
  }).toThrow(
    new TypeError('Text should be provided as first argument and be a string.')
  );
});

it('should throw an error if no size is provided or invalid type.', () => {
  expect(() => {
    chunk('hello world');
  }).toThrow(
    new TypeError(
      'Size should be provided as 2nd argument and be a number greater than zero.'
    )
  );
  expect(() => {
    chunk('hello world', 0);
  }).toThrow(
    new TypeError(
      'Size should be provided as 2nd argument and be a number greater than zero.'
    )
  );
});

it('should return an array of strings.', () => {
  const pieces = chunk('hello world', 5);
  expect(pieces).toEqual(['hello', 'world']);
});

it('should not cut in the middle of words', () => {
  const pieces = chunk('hello world how are you?', 7);
  expect(pieces).toEqual(['hello', 'world', 'how are', 'you?']);
});

it('should truncate a word if longer than size', () => {
  const pieces = chunk('hello you', 4);
  expect(pieces).toEqual(['hell', 'o', 'you']);
});

it('should count double width characters as two individual characters', () => {
  const pieces = chunk('🧀🧀🧀🧀 🧀🧀🧀🧀', 4);
  expect(pieces).toEqual(['🧀🧀', '🧀🧀', '🧀🧀', '🧀🧀']);
});

// this test does not pass yet
it.skip('should not cut combined characters', () => {
  // one woman runner emoji with a colour is seven characters
  // RUNNER(2) + COLOUR(2) + ZJW + GENDER + VS15
  const runners = '🏃🏽‍♀️🏃🏽‍♀️🏃🏽‍♀️';
  // each of these characters is two bytes
  const chineseText = '𤻪𬜬𬜯';

  // split length the same as character length
  expect(chunk(runners, 7)).toEqual(['🏃🏽‍♀️', '🏃🏽‍♀️', '🏃🏽‍♀️']);
  expect(chunk(chineseText, 2)).toEqual(['𤻪', '𬜬', '𬜯']);

  // split length less than character length
  expect(chunk(runners, 2)).toEqual(['🏃🏽‍♀️', '🏃🏽‍♀️', '🏃🏽‍♀️']);
  expect(chunk(chineseText, 1)).toEqual(['𤻪', '𬜬', '𬜯']);
});
