fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()).then(d => console.log('GET OK:', d[0]))
