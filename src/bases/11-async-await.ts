import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'bUPjl3ZZ1ZuUTjHzRuV8c6jA4VlB4LoX';


const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}

const getRandomGiftUrl = async (): Promise<string> => {
    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);
    const { data }: GiphyRandomResponse = await response.json();

    return data.images.original.url;
};


getRandomGiftUrl().then(createImageInsideDOM)