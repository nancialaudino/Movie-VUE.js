import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import MovieDetail from "../views/MovieDetail.vue"
import Login from "../views/Login.vue"
import Search from "../views/Search.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/film/:id",
    name: "MovieDetail",
    component: MovieDetail
  },
  {
    path: "/login",
    name: "Login",
    component: Login
  },
  {
    path: "/search",
    name: "Search",
    component: Search
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router