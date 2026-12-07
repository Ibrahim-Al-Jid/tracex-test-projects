const _ = require('lodash');
const leftPad = require('left-pad');
const { slugify } = require('./packages/local-utils');

const pages = ['Pricing', 'Product Tour', 'Security & Trust'];

function manifest() {
  return pages.map((title, index) => ({
    id: leftPad(String(index + 1), 3, '0'),
    slug: slugify(title),
    title: _.startCase(title),
  }));
}

if (require.main === module) {
  console.log(JSON.stringify(manifest(), null, 2));
}

module.exports = { manifest };
