import { getCategoryById } from "../utils/categories";
import type { Transaction } from "../utils/transactionTypes";
import { useAppSelector, useAppDispatch } from "../store/hook";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import KebabMenu from "./ui/KebabMenu";
import {
  removeTransaction,
  updateTransaction,
} from "../store/transactions/transactionSlice";
// import TransactionModal from "./TransactionModal";
// import { TransactionModalProps } from "./TransactionModal";

type Props = {
  transactions: Transaction[];
};

const TransactionItems = ({}: Props) => {
  const transactionsFromStore = useAppSelector((state) => state.transactions); 
  const [activeTransactionItem, setActiveTransactionItem] = useState<
    string | null
  >(null);
  const dispatch = useAppDispatch();

  function handleEdit(transaction: Transaction) {
    dispatch(updateTransaction(transaction));
    // return <TransactionModal />;
  }

  function handleDelete(transaction: Transaction) {
    dispatch(removeTransaction(transaction));
  }

  function handleActiveMenuItem(transactionId: string) {
    setActiveTransactionItem((prev) =>
      prev === transactionId ? null : transactionId,
    );
  }

  return (
    <div className="w-full min-w-0">
      {transactionsFromStore.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-500">
          No transactions yet. Add your first transaction to get started.
        </div>
      ) : (
        <div className="w-full overflow-visible">
          <table className="w-full table-fixed border-collapse">
            <colgroup>
              <col className="w-[40%]" />
              <col className="w-[20%]" />
              <col className="w-[20%]" />
              <col className="w-[20%]" />
            </colgroup>

            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-3 pr-3 text-left text-xs font-bold text-gray-900">
                  Item
                </th>

                <th className="px-3 py-3 text-left text-xs font-bold text-gray-600">
                  Category
                </th>

                <th className="px-3 py-3 text-right text-xs font-bold text-gray-900">
                  ₹ Amount
                </th>

                <th className="py-3 pl-3 text-right text-xs font-bold text-gray-900">
                  Option
                </th>
              </tr>
            </thead>

            <tbody>
              {transactionsFromStore.map((transaction) => {
                const category = transaction.categoryId
                  ? getCategoryById(transaction.categoryId)
                  : undefined;

                const isMenuOpen = activeTransactionItem === transaction.id;

                return (
                  <tr
                    key={transaction.id}
                    className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                  >
                    <td className="py-4 pr-3 text-left text-xs font-medium text-gray-900">
                      <span className="block truncate">
                        {transaction.title}
                      </span>
                    </td>

                    <td className="px-3 py-4 text-left text-xs text-gray-600">
                      {category && (
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-gray-200 px-2 py-1">
                          <span>{category.icon}</span>
                          <span className="truncate">{category.label}</span>
                        </span>
                      )}
                    </td>

                    <td className="px-3 py-4 text-right text-xs font-medium text-gray-900">
                      <span className="whitespace-nowrap">
                        ₹ {transaction.amount}
                      </span>
                    </td>

                    <td className="py-4 pl-3 text-right">
                      <button
                        type="button"
                        aria-label={`Options for ${transaction.title}`}
                        onClick={() => handleActiveMenuItem(transaction.id)}
                        className="inline-flex items-center justify-center rounded-md p-1 text-gray-600 hover:bg-gray-100"
                      >
                        <EllipsisVerticalIcon className="size-5" />
                      </button>

                      {isMenuOpen && (
                        <KebabMenu
                          handleEdit={() => handleEdit(transaction)}
                          handleDelete={() => handleDelete(transaction)}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionItems;
