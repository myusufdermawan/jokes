const getJokes = async () => {
    const config = {
        Headers : {
            Accept: `application/json`,
        },
    }
    const res = await axios.get('https://icanhazdadjoke123123.com/', config)
    console.log (res)
}