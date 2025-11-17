//Parent Class
class LibraryItem {
    constructor (title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut(){
        return this.isAvailable = false;
    }

    returnItem(){
        return this.isAvailable;
    }
}

//Test Parent Class Item
// let testItem = new LibraryItem("The Big Lebowski", 123456789,true);

// console.log(testItem);
// testItem.checkOut();
// console.log(testItem);

//Child Classes
class Book extends LibraryItem {
    constructor(title, id, isAvailable, author,genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director,duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber,publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

const testBook = new Book("The Raven Boys", 234567891, true, "Maggie Stiefvater", "Fantasty");
const testDVD = new DVD("John Wick", 345678912, true, "Chad Stahelski", "1h41m");
const testMagazine = new Magazine("Real Simple", 456789123, true, 75, "Time Inc");

const testerItems = [testBook,testDVD,testMagazine];

testerItems.forEach(item => console.log(item));

testBook.checkOut();
testDVD.checkOut();

testerItems.forEach(item => console.log(item));