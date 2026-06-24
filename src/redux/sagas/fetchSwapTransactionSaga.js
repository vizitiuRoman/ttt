import { put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';

import { 
    FETCH_SWAP_TRANSACTION_LIST_REQUEST,
    fetchSwapTransactionListSuccess,
    fetchSwapTransactionListFail
 } from '../actions/fetchSwapTrasactionAction';

const DEFAULT_TOKEN_ADDRESS = '0x2356d65ba95e9b594336f32e4d0d02d1da1fcc21'

function* fetchSwapTransactionList(action) {
  try {
    // Make an API request to fetch token data
    const tokenAddress = action.payload || DEFAULT_TOKEN_ADDRESS;
    const response = yield axios.get(`https://swap-api.thetatoken.org/swap/pair/${tokenAddress}/transactions`);

    // Dispatch success action with the received data
    yield put(fetchSwapTransactionListSuccess(response.data.body.transactions));
  } catch (error) {
    // Dispatch fail action with the error message
    yield put(fetchSwapTransactionListFail(error.message));
  }
}

// Watcher saga
function* swapTransactionSaga() {
  yield takeLatest(FETCH_SWAP_TRANSACTION_LIST_REQUEST, fetchSwapTransactionList);
}

export default swapTransactionSaga;
