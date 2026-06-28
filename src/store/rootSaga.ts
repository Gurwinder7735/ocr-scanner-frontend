import { all, fork } from "redux-saga/effects";
import { authSaga } from "@/store/modules/auth/authSaga";
import { userSaga } from "@/store/modules/user/userSaga";

export default function* rootSaga() {
  yield all([fork(authSaga), fork(userSaga)]);
}
