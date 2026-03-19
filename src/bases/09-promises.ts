const myPromises = new Promise((resolve, reject) => {
    setTimeout(() => {
        //resolve(100);
        reject('Mi amigo no volvio');
    }, 2000);
})

myPromises.then(
    myMoney => {
        console.log(`Tengo mi dinero ${myMoney}`)
    }
).catch(reason => {
    console.warn(reason)
}
).finally(() => {
    console.log('Pues a seguir con mi vida!')
})