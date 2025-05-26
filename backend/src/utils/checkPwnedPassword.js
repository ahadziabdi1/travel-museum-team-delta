import sha1 from 'js-sha1';

export const checkPasswordPwned = async (password) => {
  const sha1Hash = sha1(password).toUpperCase();
  const prefix = sha1Hash.slice(0, 5);
  const suffix = sha1Hash.slice(5);

  try {
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    if (!response.ok) return false;

    const results = await response.text();
    return results.split('\n').some((line) => {
      const [hashSuffix] = line.split(':');
      return hashSuffix === suffix;
    });
  } catch (err) {
    console.error('Failed to fetch PwnedPasswords data', err);
    return false;
  }
};
