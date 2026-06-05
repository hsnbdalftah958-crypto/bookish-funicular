import xss from 'xss';

function sanitizeValue(value) {
  if (typeof value === 'string') {
    return xss(value.trim());
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value && typeof value === 'object') {
    return sanitizeObject(value);
  }
  return value;
}

export function sanitizeObject(input) {
  if (!input || typeof input !== 'object') return input;
  return Object.keys(input).reduce((clean, key) => {
    clean[key] = sanitizeValue(input[key]);
    return clean;
  }, {});
}
