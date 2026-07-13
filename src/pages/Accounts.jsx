import { useEffect, useState } from "react";

import {
  getBillingDate,
  updateBillingDate,
  getMonthlyShareAmount,
  updateMonthlyShareAmount,
  getMonthlyShareCollection,
  updateMonthlyShare,
} from "../api/accountApi";

import EditBillingDateModal from "../components/accounts/EditBillingDateModal";
import EditMonthlyShareModal from "../components/accounts/EditMonthlyShareModal";
import MonthlyShareCollectionTable from "../components/accounts/MonthlyShareCollectionTable";
import CollectionSummaryModal from "../components/accounts/CollectionSummaryModal";
import ReceivePaymentModal from "../components/accounts/ReceivePaymentModal";


const Accounts = () => {

  const [billingDate, setBillingDate] = useState(null);

  const [monthlyShareAmount, setMonthlyShareAmount] = useState(null);

  const [members, setMembers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showBillingDateModal, setShowBillingDateModal] = useState(false);

  const [showMonthlyShareModal, setShowMonthlyShareModal] = useState(false);

  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);

  const [showReceivePaymentModal, setShowReceivePaymentModal] =
    useState(false);


  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const [

        billingDateResponse,

        monthlyShareResponse,

        membersResponse,

      ] = await Promise.all([

        getBillingDate(),

        getMonthlyShareAmount(),

        getMonthlyShareCollection(),

      ]);

      setBillingDate(billingDateResponse);

      setMonthlyShareAmount(monthlyShareResponse);

      setMembers(membersResponse);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  const saveBillingDate = async (payload) => {

    await updateBillingDate(payload);

    setShowBillingDateModal(false);

    loadData();

  };

  const saveMonthlyShare = async (payload) => {

    await updateMonthlyShareAmount(payload);

    setShowMonthlyShareModal(false);

    loadData();

  };

  const receivePayment = async (payload) => {

    try {

      await updateMonthlyShare(
        payload.id,
        {
          receivedAmount: payload.receivedAmount,
        }
      );

      setShowReceivePaymentModal(false);

      setSelectedMember(null);

      loadData();

    } catch (error) {

      console.error(error);

      alert("Failed to update payment.");

    }

  };

  if (loading) {

    return (

      <div className="text-center py-10">

        Loading...

      </div>

    );

  }

  const totalMembers = members.length;

  const totalCollected = members.reduce(
    (sum, member) => sum + Number(member.paidAmount),
    0
  );

  const totalOutstanding = members.reduce(
    (sum, member) => sum + Number(member.dueAmount),
    0
  );

  const collectionPercentage =
    totalCollected + totalOutstanding === 0
      ? 0
      : Math.round(
        (totalCollected /
          (totalCollected + totalOutstanding)) *
        100
      );

  return (

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold text-slate-800">

          Accounts

        </h1>

        <p className="text-gray-500 mt-2">

          Manage monthly collections and billing cycle.

        </p>

      </div>

      {/* Top Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Billing Start Day */}

        <div className="bg-white rounded-xl shadow-md p-6">

          <p className="text-gray-500">

            Billing Start Day

          </p>

          <h2 className="text-3xl font-bold mt-2">

            {billingDate?.billingStartDay}

          </h2>

          <button
            onClick={() => setShowBillingDateModal(true)}
            className="mt-5 text-blue-600 hover:text-blue-700 font-semibold"
          >
            ✏ Edit
          </button>

        </div>

        {/* Monthly Share */}

        <div className="bg-white rounded-xl shadow-md p-6">

          <p className="text-gray-500">

            Monthly Share

          </p>

          <h2 className="text-3xl font-bold mt-2">

            ₹{Number(monthlyShareAmount?.monthlyShareAmount || 0).toLocaleString()}

          </h2>

          <button
            onClick={() => setShowMonthlyShareModal(true)}
            className="mt-5 text-blue-600 hover:text-blue-700 font-semibold"
          >
            ✏ Edit
          </button>

        </div>

        {/* Collection Summary */}

        <div className="bg-white rounded-xl shadow-md p-6">

          <p className="text-gray-500">

            Collection Summary

          </p>

          <h2 className="text-2xl font-bold mt-2">

            View Summary

          </h2>

          <button
            onClick={() => setShowSummaryModal(true)}
            className="mt-5 text-blue-600 hover:text-blue-700 font-semibold"
          >
            👁 View
          </button>

        </div>

      </div>

      {/* Table */}

      <div>

        <h2 className="text-2xl font-bold mb-4">

          Monthly Share Collection

        </h2>

        <MonthlyShareCollectionTable
          members={members}
          onReceive={(member) => {

            setSelectedMember(member);

            setShowReceivePaymentModal(true);

          }}
        />
      </div>

      <EditBillingDateModal
        open={showBillingDateModal}
        billingStartDay={billingDate?.billingStartDay}
        onClose={() => setShowBillingDateModal(false)}
        onSave={saveBillingDate}
      />

      <EditMonthlyShareModal
        open={showMonthlyShareModal}
        monthlyShareAmount={monthlyShareAmount?.monthlyShareAmount}
        onClose={() => setShowMonthlyShareModal(false)}
        onSave={saveMonthlyShare}
      />

      <CollectionSummaryModal
        open={showSummaryModal}
        totalMembers={totalMembers}
        totalCollected={totalCollected}
        totalOutstanding={totalOutstanding}
        collectionPercentage={collectionPercentage}
        onClose={() => setShowSummaryModal(false)}
      />

      <ReceivePaymentModal
        open={showReceivePaymentModal}
        member={selectedMember}
        onClose={() => {
          setShowReceivePaymentModal(false);
          setSelectedMember(null);}}
        onSave={receivePayment}
      />

    </div>

  );

};

export default Accounts;