import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { Book } from "../features/books/bookSlice";

interface Props {
  book: Book;
}

const BookCard: React.FC<Props> = ({ book }) => {
  return (
    <Card className="shadow-md">
      <CardContent>
        <Typography variant="h6">{book.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {book.author} • {book.year} • {book.category}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BookCard;
