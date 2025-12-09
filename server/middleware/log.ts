export default eventHandler((event) => {
    console.log('New request: ' + getRequestURL(event))
})