import React, { useState, useEffect } from "react";
import { Form, Input, message, Modal, Select, Table, DatePicker } from "antd";
import { UnorderedListOutlined, AreaChartOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Layout from "./../components/layouts/Layout";
import axios from "axios";
import Spinner from "../components/Spinner";
import moment from 'moment';
import Analytics from "../components/Analytics";
const { RangePicker } = DatePicker;

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allTransaction, setAllTransaction] = useState([]);
  const [frequency, setFrequency] = useState("7");
  const [selectedDate, setSelectedDate] = useState([]);
  const [type, setType] = useState("all");
  const [viewData, setViewData] = useState('table');
  const [editable, setEditable] = useState(null);
  //table data

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      render: (text) => <span>{moment(text).format("DD-MM-YYYY")}</span>
    },
    {
      title: "Amount",
      dataIndex: "amount"
    },
    {
      title: "Type",
      dataIndex: "type"
    },
    {
      title: "Category",
      dataIndex: "category"
    },
    {
      title: "Refrence",
      dataIndex: "refrence"
    },
    {
      title: "Actions",
      render: (text, record) => (
        <div>
          <EditOutlined onClick={() => {
            setEditable(record)
            setShowModal(true)
          }} />

          <DeleteOutlined className="mx-2" onClick={() => { handleDelete(record) }} />
        </div>
      )
    },
  ];



  //getting all transaction to display in homepage
  const getAllTransaction = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token; // get JWT from localStorage
      setLoading(true);
      if (!token) {
        message.error("No token found, please login again");
        return;
      }


      const res = await axios.post("http://localhost:3000/transaction/get-trans",
        {
          userid: user._id,
          frequency: frequency,
          selectedDate: selectedDate,
          type: type,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // send JWT
          },
        }
      );
      setLoading(false);
      setAllTransaction(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
      setLoading(false);
      message.error("Failed to fetch transactions");
    }
  };

  //useEffect Hook
  useEffect(() => {
    getAllTransaction();
  }, [frequency, selectedDate, type]);

  //delete handler
  const handleDelete = async (record) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token;
      setLoading(true);
      if (!token) {
        message.error("No token found, please login again");
        return;
      }

      await axios.post("http://localhost:3000/transaction/delete-trans",
        { transactionId: record._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLoading(false);
      getAllTransaction(); // Refresh transactions after delete
      message.success('Transaction Deleted Successfully');
    } catch (error) {
      console.log(error);
      setLoading(false);
      message.error("Failed to delete transaction");
    }
  }
  //form handling
  const handleSubmit = async (values) => {
    console.log(values);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token; // get JWT from localStorage
      setLoading(true);
      if (!token) {
        message.error("No token found, please login again");
        return;
      }


      if (editable) {
        await axios.post("http://localhost:3000/transaction/edit-trans",
          {
            payload: {
              ...values,
              userId: user._id,

            },
            transactionId: editable._id
          },
          {
            headers: {
              Authorization: `Bearer ${token}`, // send JWT
            },
          }
        );
        setLoading(false);
        getAllTransaction(); // Fetch updated transactions after edit
        message.success("Transaction Updated Successfully");
      }
      else {
        await axios.post("http://localhost:3000/transaction/add-trans",
          { ...values },
          {
            headers: {
              Authorization: `Bearer ${token}`, // send JWT
            },
          }
        );
        setLoading(false)
        getAllTransaction();
        message.success("Transaction Added Successfully");
      }

      setShowModal(false);
      setEditable(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setLoading(false);
      message.error("Failed to add transaction");
    }
  };

  return (
    <Layout>
      {loading && <Spinner />}
      <div className="filters">

        <div>
          <h6>Select Frequency</h6>
          <Select value={frequency} onChange={(values) => setFrequency(values)}>
            <Select.Option value="7">Last 1 Week</Select.Option>
            <Select.Option value="30">Last 1 Month</Select.Option>
            <Select.Option value="365">Last 1 Year</Select.Option>
            <Select.Option value="custom">custom</Select.Option>
          </Select>
          {frequency === 'custom' && <RangePicker value={selectedDate} onChange={(values) => setSelectedDate(values)} />}
        </div>

        <div className="filter-tab">
          <h6>Select Type</h6>
          <Select value={type} onChange={(values) => setType(values)}>
            <Select.Option value="all">ALL</Select.Option>
            <Select.Option value="income">INCOME</Select.Option>
            <Select.Option value="expense">EXPENSE</Select.Option>
          </Select>
          {frequency === 'custom' && <RangePicker value={selectedDate} onChange={(values) => setSelectedDate(values)} />}
        </div>


        <div className="switch-icons">
          <UnorderedListOutlined className={`mx-2 ${viewData === 'table' ? 'active-icon' : 'inactive-icon'}`} onClick={() => setViewData('table')} />
          <AreaChartOutlined className={`mx-2 ${viewData === 'analytics' ? 'active-icon' : 'inactive-icon'}`} onClick={() => setViewData('analytics')} />
        </div>
        <div>


          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            Add New
          </button>
        </div>
      </div>
      <div className="content">
        {viewData === 'table' ? <Table columns={columns} dataSource={allTransaction} />
          : <Analytics allTransaction={allTransaction} />}
      </div>
      <Modal
        title={editable ? "Edit Transaction" : "Add New Transaction"}
        open={showModal}
        onCancel={() => setShowModal(false)}
        footer={false}
      >
        <Form layout="vertical" onFinish={handleSubmit} initialValues={editable}>
          <Form.Item label="Amount" name="amount">
            <Input type="text" />
          </Form.Item>

          <Form.Item label="Type" name="type">
            <Select>
              <Select.Option value="income">Income</Select.Option>
              <Select.Option value="expense">Expense</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Category" name="category">
            <Select>
              <Select.Option value="salary">Salary</Select.Option>
              <Select.Option value="tip">Tip</Select.Option>
              <Select.Option value="project">Project</Select.Option>
              <Select.Option value="food">Food</Select.Option>
              <Select.Option value="movie">Movie</Select.Option>
              <Select.Option value="bills">Bills</Select.Option>
              <Select.Option value="medical">Medical</Select.Option>
              <Select.Option value="fee">Fee</Select.Option>
              <Select.Option value="tax">Tax</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Date" name="date">
            <Input type="date" />
          </Form.Item>

          <Form.Item label="Refrence" name="refrence">
            <Input type="text" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input type="text" />
          </Form.Item>

          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary">{" "}
              SAVE
            </button>
          </div>
        </Form>
      </Modal>
    </Layout>
  );
};

export default HomePage;
