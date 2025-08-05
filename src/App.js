import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
           <code>Welcome</code> to my world!.
        </p>
        <a
          className="App-link"
          href="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGo5dHJibDNvdzdvaWdjaGdvbWF6NHJtdG5pOGx2MHhjbDBqOHkxbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/kyLYXonQYYfwYDIeZl/giphy.gif"
          target="_blank"
          rel="noopener noreferrer"
        >
          click here 
        </a>
      </header>
    </div>
  );
}

export default App;
