import { useEffect, useState } from "react";

const ReceivePaymentModal = ({
    open,
    member,
    onClose,
    onSave,
}) => {

    const [amount, setAmount] = useState("");

    useEffect(() => {

        if (open) {

            setAmount("");

        }

    }, [open]);

    if (!open || !member) {

        return null;

    }

    const handleReceive = () => {

        const value = Number(amount);

        if (value <= 0) {
            alert("Enter a valid amount.");
            return;
        }

        if (value > Number(member.dueAmount)) {
            alert("Amount cannot exceed the remaining due.");
            return;
        }

        onSave({
            id: member.id,
            receivedAmount: value,
        });

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white rounded-xl shadow-xl w-[420px]">

                <div className="border-b p-5">

                    <h2 className="text-2xl font-bold">

                        Receive Payment

                    </h2>

                </div>

                <div className="p-6 space-y-4">

                    <div>

                        <p className="text-gray-500">
                            Member
                        </p>

                        <p className="font-semibold text-lg">
                            {member.memberName}
                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div>

                            <p className="text-gray-500">
                                Monthly Share
                            </p>

                            <p className="font-semibold">
                                ₹{Number(member.monthlyShare).toLocaleString()}
                            </p>

                        </div>

                        <div>

                            <p className="text-gray-500">
                                Already Paid
                            </p>

                            <p className="font-semibold">
                                ₹{Number(member.paidAmount).toLocaleString()}
                            </p>

                        </div>

                    </div>

                    <div>

                        <p className="text-gray-500">
                            Remaining Due
                        </p>

                        <p className="font-semibold text-red-600">
                            ₹{Number(member.dueAmount).toLocaleString()}
                        </p>

                    </div>

                    <div>

                        <label className="block mb-2 font-medium">

                            Receive Amount

                        </label>

                        <input
                            type="number"
                            min="1"
                            max={member.dueAmount}
                            value={amount}
                            onChange={(e) =>
                                setAmount(e.target.value)
                            }
                            className="w-full border rounded-lg p-3"
                        />

                    </div>

                </div>

                <div className="border-t p-5 flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        className="px-5 py-2 rounded-lg bg-gray-300"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleReceive}
                        className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white"
                    >
                        Receive
                    </button>

                </div>

            </div>

        </div>

    );

};

export default ReceivePaymentModal;