import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBvQsOZ4m28PvT5HzPll7s2W_2B-2PCBi0",
  authDomain: "civic-report-f79d9.firebaseapp.com",
  projectId: "civic-report-f79d9",
  appId: "1:285240355736:web:d318a8c436fad2d380d9ed"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);