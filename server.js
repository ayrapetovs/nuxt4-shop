import jsonServer from 'json-server'
import auth from 'json-server-auth'

const server = jsonServer.create()
const router = jsonServer.router('db.json')

server.use(jsonServer.defaults())
server.db = router.db
server.use(auth)
server.use(router)

server.listen(3002, () => {
  console.log('✅ JSON Server with Auth running on http://localhost:3002')
})
