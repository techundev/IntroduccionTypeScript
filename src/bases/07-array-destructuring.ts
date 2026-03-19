const characterNames: string[] = ['Goku', 'Vegeta', 'Trunks'];

const goku = characterNames.find(x => "Goku");
const valor = characterNames.map(x => `Cha: ${x}`)
console.log(valor)
const [, , c3] = characterNames;

console.log({ c3 });

const returnsArrayFn = () => {
    return ['A', 0] as const;
}

const [letters, numbers] = returnsArrayFn();
console.log(letters, numbers)


const useState = (value: string) => {
    return [
        value,
        (newValue: string) => {
            console.log(newValue)
        }
    ] as const;
}

const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta')