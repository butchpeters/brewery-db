type PaginationProps = {
  page: number;
  max: number;
  onPageChanged: (page: number) => void;
};

export function Pagination({ page, max, onPageChanged }: PaginationProps) {
  return (
    <div className="flex justify-end gap-4 mr-4">
      {page > 0 && (
        <button
          className="rounded-md border-1 px-4 cursor-pointer"
          onClick={() => onPageChanged(page - 1)}
        >
          Prev
        </button>
      )}
      <p>
        Page {page + 1} of {max}
      </p>
      {page + 1 < max && (
        <button
          className="rounded-md border-1 px-4 cursor-pointer"
          onClick={() => onPageChanged(page + 1)}
        >
          Next
        </button>
      )}
    </div>
  );
}
