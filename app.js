// string methods
let str = 'Text lorem ipsum'
// method -tayyor funksiya
// 1.toUpperCase()
console.log(str.toUpperCase());
// 2.toLowerCase()
console.log(str.toLowerCase());
// 3.Index - 0dan boshlab hisoblaydi
console.log(str[2]);
console.log(str.indexOf('lorem'));
console.log(str.indexOf('lorem1'));
console.log(str.charAt(1));
// character

// 4.length
console.log('Sherzod'.length);
// 1dan boshlab hisoblaydi

// 5.slice
console.log(str.slice(5, 10));

// 6.replace(), replaceAll()
let text =`Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias repellat quae quod reiciendis architecto dolorum quidem reprehenderit, quasi tempora quis, sed perspiciatis temporibus cumque, fugiat deleniti sapiente commodi? Iste, enim. Magni, ipsum aperiam hic obcaecati nobis autem consectetur a totam officia aliquid alias asperiores minima, aspernatur vel inventore ad. Veritatis.`

console.log(text.replaceAll('elit', 'ipsum'));

// 7.split()
let splittedText =text.split('');

// 8.join()
console.log(splittedText.join(''));





