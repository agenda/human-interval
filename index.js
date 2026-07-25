const numbered = require('numbered');

const units = {};
units.second = 1000;
units.minute = units.second * 60;
units.hour = units.minute * 60;
units.day = units.hour * 24;
units.week = units.day * 7;
units.month = units.day * 30;
units.year = units.day * 365;

const regexp = /(second|minute|hour|day|week|month|year)s?/;
const article = /^an?$/;

// numbered.parse() returns 0 for anything it cannot parse, which is
// indistinguishable from a genuine zero, so only trust 0 when the words say so.
const parseWords = words => {
  if (article.test(words)) {
    return 1;
  }

  const number = numbered.parse(words);
  return number === 0 && !/\bzero\b/.test(words) ? Number.NaN : number;
};

const humanInterval = time => {
  if (!time || typeof time === 'number') {
    return time;
  }

  let result = Number.NaN;

  time = time.replace(/([^a-z\d.-]|and)+/g, ' ');

  for (;;) {
    const match = time.match(regexp);
    if (!match) {
      return result;
    }

    const matchedNumber = time.slice(0, match.index).trim();
    const unit = units[match[1]];
    let number = 1;
    if (matchedNumber.length > 0) {
      number = Number.parseFloat(matchedNumber);
      if (Number.isNaN(number)) {
        number = parseWords(matchedNumber);
      }
    }

    if (Number.isNaN(result)) {
      result = 0;
    }

    result += number * unit;
    time = time.slice(match.index + match[0].length);
  }
};

module.exports = humanInterval;
