# Respuestas a las preguntas · U2.9 GameZone API REST

## Ejercicio 1
**¿Por qué `?plataforma=Xbox` responde 200 con `[]` y no 404?**
Porque la petición es correcta y el recurso existe: `/api/juegos` es una colección válida.
Un filtro solo reduce esa colección, y una colección con cero elementos es un resultado
legítimo (una lista vacía). El 404 se reserva para un recurso concreto que no existe
(por ejemplo `/api/juegos/<id inexistente>`). Si la consulta devolviera 404, el cliente no
podría distinguir "no hay juegos de Xbox" de "esta URL no existe".

## Ejercicio 2
**Si quitas `returnDocument: 'after'`, ¿qué precio devuelve el PUT de 9.99? ¿Se ha guardado el cambio?**
Devolvería el documento tal como estaba **antes** de la modificación, es decir, el precio
anterior (19.99), porque por defecto `findByIdAndUpdate` devuelve el original. El cambio
**sí se guarda** en MongoDB: solo cambia lo que se devuelve. Un GET posterior mostraría 9.99.

## Ejercicio 3
**¿Por qué REST Client sí obtiene los juegos y el navegador no?**
CORS es una protección que aplica el **navegador**, no el servidor. La página está en
`localhost:4200` y la API en `localhost:3000`: distinto puerto, luego distinto origen
(origen = protocolo + dominio + puerto). El servidor sí responde y envía los datos, pero
el navegador, al no ver la cabecera `Access-Control-Allow-Origin` que autorice ese origen,
impide que el JavaScript de la página lea la respuesta. REST Client no es un navegador,
no ejecuta código de una página de otro origen y no aplica la política del mismo origen,
así que recibe la respuesta sin problema.

**¿Por qué `http://127.0.0.1:4200` vuelve a dar error de CORS?**
Aunque `127.0.0.1` y `localhost` apunten a la misma máquina, para el navegador son
dominios distintos y, por tanto, orígenes distintos. Hemos configurado `cors` con
`origin: 'http://localhost:4200'`, y la comparación es literal: la API solo autoriza
exactamente ese origen. Una petición con `Origin: http://127.0.0.1:4200` no coincide, no se
envía `Access-Control-Allow-Origin` y el navegador bloquea la respuesta.
