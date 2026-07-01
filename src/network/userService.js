import { store } from "src/store";

export class UserService {
      static GetToken() {
            const state = store.getState()
            
return state?.user?.data?.token
      }
}