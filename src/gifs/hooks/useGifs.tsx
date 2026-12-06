import React, { useRef, useState } from 'react'
import { getGifsByQuery } from '../actions/get-gifs-by-query.actions';
import type { Gif } from '../interfaces/gif.interface';

//const gifsCache: Record<string, Gif[]> = {};


export const useGifs = () => {
    const [gifs, setGifs] = useState<Gif[]>([])
    const [previousTerms, setPreviousTerms] = useState<string[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});


    //muestra la busqueda anterior al hacer click en la busqueda previa
    const handleTermClicked = async (term: string) => {
        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }


        const gifs = await getGifsByQuery(term);
        setGifs(gifs);
    }

    const handleSearch = async (query: string = '') => {
        query = query.trim().toLowerCase();

        if (query.length === 0) return;

        if (previousTerms.includes(query)) return;

        setPreviousTerms([query, ...previousTerms.splice(0, 8)]);

        const gifs = await getGifsByQuery(query);

        setGifs(gifs);


        gifsCache.current[query] = gifs;
        console.log(gifsCache);

    };

    return {
        //Properties
        gifs,

        //Methods
        handleSearch,
        previousTerms,
        handleTermClicked,

    }
}



