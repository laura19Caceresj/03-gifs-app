import { GifList } from "./gifs/components/GifList"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"
import { mockGifs } from "./mock-data/gifs.mock"
import { useState } from "react"


export const GifsApp = () => {

    const [previousTerms, setPreviousTerms] = useState(['dragon ball z']);

    const handleTermClicked = (term: string) => {
        console.log({ term });
    }

    const handleSearch = ((query: string = '') => {

        //Validar que el query **no este vacio**
        if (query.length === 0) return;

        //Convertir el query a minúsculas y eliminar espacios en blanco
        query = query.trim().toLowerCase();

        //Evitar búsquedas duplicadas verificando si el término ya 
        // existe en previousTerms ( si existe, no hacer nada )
        if (previousTerms.includes(query)) return;


        //Actualizar previousTerms agregando el nuevo término al
        //  inicio y limitando a 8 elementos máximo, es decir no 
        // puede ser un arreglo de más de 8.
        setPreviousTerms([query, ...previousTerms.splice(0, 7)]);


    });



    return (



        <>
            {/*Header*/}
            <CustomHeader
                title="Buscador de gifs"
                description="Descubre y comparte el Gif perfecto" />

            {/*Search */}



            <SearchBar
                placeholder="Busca lo que quieras"
                onQuery={handleSearch}
            />


            {/*Busquedas previas*/}
            <PreviousSearches
                searches={previousTerms}
                onLabelClicked={handleTermClicked}
            />

            {/*Gifs*/}
            <GifList gifs={mockGifs} />
        </>
    );

};