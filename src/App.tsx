import { Book } from "./models/types";
import {useState} from 'react'

const App = () => {
  const books: Book[] = [
    { id: 1, title: "Book 1", file: "/sample_book 1.txt" },
    { id: 2, title: "Book 2", file: "/sample_book 2.txt" },
  ];

  const [content, setContent] = useState<string>('')
  const [selectedBook, setSelectedBook] = useState<string | null>(null)

  const loadBook = async (book: Book) => {
    const response = await fetch(book.file);
    const text = await response.text()
    setSelectedBook(book.title)
    setContent(text)
  }
  return <>
    <h1>Simple Book Reader</h1>

    <ul>
      {books.map((book) => (
        <li key={book.id}>
          <button onClick={() => loadBook(book)}>{book.title}</button>
        </li>
      ))}
    </ul>

    {selectedBook && (
      <div>
        <pre>{content}</pre>
      </div>
    )}
  </>;
};

export default App;
