interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address?: Address;
}

interface Address {
    postalCode: string;
    city: string;
}

const ironman: Person = {
    firstName: 'Armando',
    lastName: 'Santos',
    age: 27,
    address: {
        postalCode: 'ABC-123',
        city: 'New York'
    }
};

console.log(ironman);

//const spiderman = { ...ironman }

//ironman.firstName = 'Peter';
//ironman.lastName = 'Parker';

//console.log(ironman, spiderman);