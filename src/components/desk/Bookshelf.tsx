interface BookshelfProps {
  side: "left" | "right";
}

const bookColors = [
  "hsl(16, 40%, 35%)",
  "hsl(140, 30%, 30%)",
  "hsl(45, 50%, 45%)",
  "hsl(200, 30%, 35%)",
  "hsl(30, 40%, 40%)",
  "hsl(350, 30%, 35%)",
  "hsl(80, 25%, 35%)",
  "hsl(270, 20%, 35%)",
];

const Bookshelf = ({ side }: BookshelfProps) => {
  const shelfBooks = [
    // Top shelf
    [
      { w: 14, h: 55, color: bookColors[0] },
      { w: 12, h: 50, color: bookColors[1] },
      { w: 16, h: 58, color: bookColors[2] },
      { w: 10, h: 45, color: bookColors[3] },
      { w: 13, h: 52, color: bookColors[4] },
    ],
    // Bottom shelf
    [
      { w: 15, h: 53, color: bookColors[5] },
      { w: 11, h: 48, color: bookColors[6] },
      { w: 14, h: 56, color: bookColors[7] },
      { w: 12, h: 50, color: bookColors[0] },
      { w: 16, h: 54, color: bookColors[2] },
    ],
  ];

  return (
    <div className={`absolute top-[2%] ${side === "left" ? "left-[2%]" : "right-[2%]"} w-[13%] h-[52%]`}>
      {/* Shelf frame */}
      <div className="w-full h-full bg-gradient-to-b from-[hsl(25,30%,30%)] to-[hsl(25,25%,25%)] rounded-sm border-2 border-[hsl(25,20%,22%)] flex flex-col shadow-lg">
        {shelfBooks.map((shelf, si) => (
          <div key={si} className="flex-1 flex flex-col justify-end px-1 pb-0.5">
            <div className="flex items-end gap-[2px] justify-center">
              {shelf.map((book, bi) => (
                <div
                  key={bi}
                  className="rounded-t-[1px] shadow-sm"
                  style={{
                    width: `${book.w}%`,
                    height: `${book.h}%`,
                    backgroundColor: book.color,
                    boxShadow: `inset -2px 0 3px rgba(0,0,0,0.2), inset 1px 0 1px rgba(255,255,255,0.05)`,
                  }}
                />
              ))}
            </div>
            {/* Shelf surface */}
            <div className="w-full h-1.5 bg-gradient-to-b from-[hsl(25,25%,35%)] to-[hsl(25,20%,28%)] -mb-0.5 shadow-sm" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;
