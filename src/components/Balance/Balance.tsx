import type { IconType } from "react-icons";
import { PiEye, PiEyeClosed } from "react-icons/pi";

type BalanceInfo = {
  text: string;
  NewIcon: IconType;
  balance: string;
  showBalance?: boolean;
};

export function Balance({ text, NewIcon, balance, showBalance }: BalanceInfo) {
  return (
    <div className="border shadow-md border-gray-200 rounded-sm flex flex-col p-5 gap-1.5 w-59.75 h-36.5">
      <div className="flex items-center gap-2">
        <NewIcon />
        <span>{text}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-bold">R$ {balance}</span>
        {showBalance === undefined ? null : showBalance ? (
          <PiEye />
        ) : (
          <PiEyeClosed />
        )}
      </div>
    </div>
  );
}
