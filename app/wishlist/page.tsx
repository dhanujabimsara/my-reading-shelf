// In the wishlist card, replace the image div with:
<div className="relative w-20 h-28 rounded-md overflow-hidden bg-stone-200">
  <img
    src={book.getCoverUrl()}
    alt={book.title}
    className="w-full h-full object-cover"
    onError={(e) => {
      const target = e.target as HTMLImageElement;
      target.src = book.fallback;
    }}
  />
</div>