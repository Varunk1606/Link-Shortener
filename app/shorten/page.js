"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setGenerated] = useState("")

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                seturl("")
                setshorturl("")
                console.log(result)
                alert(result.message)

            })
            .catch((error) => console.error(error));
    }


    return (
        <div className='mx-auto max-w-lg bg-blue-200 my-16 p-8 rounded-lg flex flex-col gap-5'>
            <h1 className='font-bold text-2xl text-center'>Generate Your Short Urls</h1>
            <div className='flex flex-col gap-3'>
                <input value={url} className='p-2 outline-blue-900 bg-white rounded-lg' type="text" placeholder='Enter your URL' onChange={e => { seturl(e.target.value) }} />
                <input value={shorturl} className='p-2 outline-blue-900 bg-white rounded-lg' type="text" placeholder='Enter your preferred short URL text' onChange={e => { setshorturl(e.target.value) }} />
                <button onClick={generate} className=' bg-blue-700 p-1 rounded-lg hover:bg-blue-600 shadow-2xl text-white font-bold text-lg'>Generate</button>
                {generated && <> <span className='font-bold text-lg'>Your Link </span><code><Link target="_blank" href={generated}>{generated}</Link>
                </code></>}
            </div>
        </div>
    )
}

export default Shorten;
