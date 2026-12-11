import { memo, ReactElement } from "react"
import { Navigate } from "react-router-dom";

const getToken = () => {
  return localStorage.getItem("token") || sessionStorage.getItem("token")
}

interface propsType {
  children: ReactElement
}

export const AuthRouter = memo<propsType>((props) => {
  const { children } = props
  const token = getToken()
  if (token) {
    return <>{children}</>
  } else {
    return <Navigate to={'/loginPage'} />
  }
})