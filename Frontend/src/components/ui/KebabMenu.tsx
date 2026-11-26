import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

type kebabMenuProps = {
  handleEdit: () => void;
  handleDelete: () => void;
};

const KebabMenu = ({ handleEdit, handleDelete }: kebabMenuProps) => {
  return (
    <div
      role="menu"
      className="absolute z-150 mt-2 w-40 origin-top-right rounded-xl border border-gray-100 bg-white p-1 shadow-lg"
    >
      <button
        type="button"
        role="menuitem"
        onClick={handleEdit}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-1 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
      >
        <PencilIcon className="size-4 text-gray-500" />
        Edit
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={handleDelete}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-1 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
      >
        <TrashIcon className="size-4" />
        Delete
      </button>
    </div>
  );
};

export default KebabMenu;
