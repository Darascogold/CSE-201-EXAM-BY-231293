function PalindromeGenerator(word) {
	const reversed = word.split('').reverse().join('');
	if (word === reversed) {
		console.log(word + ' is a palindrome');
	} else {
		console.log(word + ' is not a palindrome');
	}
}
PalindromeGenerator('level');
PalindromeGenerator('hello');
