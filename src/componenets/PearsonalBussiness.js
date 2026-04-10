import React from "react";
import "./Personal.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import LeadDashNav from "./LeadDashNav";

import { getActiveTower, tower_details } from "./TowerConfig";
import { Prev } from "react-bootstrap/esm/PageItem";
import useFormNavigation from "../hooks/useFormNavigation";
import { useParams } from "react-router-dom";
import { AiOutlinePauseCircle } from "react-icons/ai";
import { MdOpacity } from "react-icons/md";
import { useSelector } from "react-redux";
const PearsonalBussiness = () => {
  const token = sessionStorage.getItem("token");
  console.log("token", token);

  const [isdvalue, SetIsdvalue] = useState([]);
  const [gender, setGender] = useState([]);
  const [createdEmpId, setCreatedEmpId] = useState(null);
  const [qualification, setQualification] = useState([]);

  const [addressData, setAddressData] = useState({});
  const [employeeSaved, setEmployeeSaved] = useState(false);
  const [employeExist, SetEmployeeExist] = useState("");

  const [data, setData] = useState([]);

  // const PORT=process.env.REACT_APP_BACKEND_PORT;
  // const BASE_URL=process.env.REACT_APP_BASE_URL;

  const navigate = useNavigate();

  const location = useLocation();
  // const email = location.state?.userData?.email;
  // const password = location.state?.userData?.password;
  const emailSend = sessionStorage.getItem("registerEmail");
  const passwordSend = sessionStorage.getItem("registerPassword");

  console.log("register email", emailSend);
  console.log("register password", passwordSend);

  const localTimeZone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "Etc/UTC";

  const initialEmployee = {
    name: "",
    gender: "",
    dob: "",
    // default to user's timezone so date/time shows by default
    timezone: localTimeZone,
    timezoneDateTime: "",
    isdCode: "",
    phone: "",
    email: emailSend || "",
    password: passwordSend || "",
    qualification: "",
    customQualification: "", // temporary UI field
    experience: "",
  };

  const emptyEmployee = {
    name: "",
    gender: "",
    dob: "",
    timezone: localTimeZone,
    timezoneDateTime: "",
    isdCode: "",
    phone: "",
    email: "",
    password: "",
    qualification: "",
    experience: "",
  };
  const [input, setInput] = useState(initialEmployee);
  const [timezoneOptions, setTimezoneOptions] = useState([]);

  const formatGMTOffset = (offsetMinutes) => {
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMinutes);
    const hh = String(Math.floor(abs / 60)).padStart(2, "0");
    const mm = String(abs % 60).padStart(2, "0");
    return `UTC${sign}${hh}:${mm}`;
  };

  const formatDateTimeLocalFromUTCDate = (date) => {
    const yyyy = String(date.getUTCFullYear());
    const MM = String(date.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(date.getUTCDate()).padStart(2, "0");
    const HH = String(date.getUTCHours()).padStart(2, "0");
    const mm = String(date.getUTCMinutes()).padStart(2, "0");
    return `${yyyy}-${MM}-${dd}T${HH}:${mm}`;
  };

  const getDateTimeForGMTOffset = (offsetMinutes) => {
    const now = new Date();
    const target = new Date(now.getTime() + offsetMinutes * 60000);
    // Use UTC getters so the value represents the target timezone's local clock time.
    return formatDateTimeLocalFromUTCDate(target);
  };

  const getTimeZoneOffsetMinutes = (timeZone, date) => {
    // Offset between the target timezone and UTC at the provided date.
    // Compute by formatting the date into target TZ parts, then mapping it back to a UTC timestamp.
    const dtf = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const parts = dtf.formatToParts(date);
    const p = {};
    for (const part of parts) {
      if (part.type !== "literal") p[part.type] = part.value;
    }

    const utcTime = Date.UTC(
      Number(p.year),
      Number(p.month) - 1,
      Number(p.day),
      Number(p.hour),
      Number(p.minute),
      Number(p.second),
    );

    return Math.round((utcTime - date.getTime()) / 60000);
  };

  const getDateTimeForTimeZone = (timeZone) => {
    const now = new Date();
    const dtf = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const parts = dtf.formatToParts(now);
    const p = {};
    for (const part of parts) {
      if (part.type !== "literal") p[part.type] = part.value;
    }

    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  };

  const getTimeZoneCountryAndCity = (timeZone, now) => {
    const city = (timeZone.split("/")?.pop() || "").replace(/_/g, " ").trim();
    const cityLower = city ? city.toLowerCase() : "city";

    // Example: "India Standard Time" -> "India"
    let country = "";
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        timeZoneName: "long",
      }).formatToParts(now);
      const tzName = parts.find((p) => p.type === "timeZoneName")?.value || "";

      country = tzName
        .replace(/(Standard|Daylight)\s+Time$/i, "")
        .replace(/\s+Time$/i, "")
        .trim();

      // If the result still looks generic/empty, fallback to IANA first segment.
      if (!country)
        country = (timeZone.split("/")?.[0] || "").replace(/_/g, " ");
    } catch {
      country = (timeZone.split("/")?.[0] || "").replace(/_/g, " ");
    }

    return { country, cityLower };
  };

  // console.log("Email:", email);
  // console.log("Password:", password);

  const [enterprise, SetEnterprise] = useState({});
  const [eid, setEid] = useState("");
  const [ename, setEname] = useState("");

  const [buid, SetBuid] = useState("");
  const [bussinessunit, setBussinessunit] = useState([]);

  const [userId, setUserId] = useState(null);
  const [isEmpCreated, setIsEmpCreated] = useState(false);

  const [errors, setErrors] = useState({});

  const [empExist, setEmpExist] = useState({});
  // const [serverUrl, setServerUrl] = useState("");

  const serverUrl = sessionStorage.getItem("serverUrl");

  const { containerRef, handleKeyDown } = useFormNavigation();

  console.log("server url in employee", serverUrl);

  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  const activeTowerObj = getActiveTower();
  const activeTower = activeTowerObj?.tower;

  const businessUnitId = useSelector(
    (state) => state.businessUnit?.businessUnitId,
  );
  const decodedBuid = businessUnitId || null;

  /// get active tower................................

  useEffect(() => {
    const activeTowerObj = getActiveTower();
    const activeTower = activeTowerObj?.tower;

    if (activeTowerObj) {
      console.log("active tower available", activeTower);
      const serverUrl = activeTowerObj.server;
      console.log("server url", serverUrl);
      // setServerUrl(serverUrl)
      sessionStorage.setItem("serverUrl", serverUrl);
    } else {
      console.log("No active tower found");
    }
  }, [token, serverUrl]);

  // ......enterprise fetching.......................................................

  useEffect(() => {
    if (!token || !serverUrl) return;

    axios
      .get(`${serverUrl}/enterprises`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        const value = Array.isArray(response.data)
          ? response.data
          : [response.data];
        console.log("enterprise", value);
        SetEnterprise(value);
        const name = value[0]?.name;
        console.log("enterprise name", name);
        setEname(name);
        setEid(value[0]?.eid);
      })
      .catch((err) => {
        console.log("error in enterprise get", err?.response?.data);
        toast.error("error in entrprise get");
      });
  }, [token, serverUrl, eid]);

  /////// Get bussiness units................

  useEffect(() => {
    if (!eid) return;

    console.log("Calling BU API with eid:", eid);
    let url = `${serverUrl}/enterprises/${eid}/bussinessunits`;

    if (decodedBuid) {
      url = `${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`;
    }

    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        const bu = Array.isArray(response.data)
          ? response.data
          : [response.data];
        setBussinessunit(bu);
        SetBuid(bu[0]?.buid);
        console.log("bussiness unit in employee under bu", bu[0]?.buid);
        console.log(
          "busssiness units under enterprise in employee unde bu",
          bu,
        );
        // localStorage.setItem("bussinessunit",JSON.stringify(bu))

        // alert("bussiness units got")
      })
      .catch((err) => {
        console.log("error", err?.response?.data);
        toast.error("error in bussiness unit fetching");
      });
  }, [eid, decodedBuid, token]);

  /// check employeee created or nott.........................................

  useEffect(() => {
    if (!token) return;

    axios
      .get(`${serverUrl}/enterprises/employee/empty`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        SetEmployeeExist(response.data);
        console.log("employee exist", response.data);
      })
      .catch((err) => {
        console.log("error in employee check status", err?.response?.data);
        toast.error("error in employee check");
      });
  }, [token, enterprise]);

  //....................isd values fetch...................................................
  useEffect(() => {
    axios
      .get(`${serverUrl}/master/code?name=isd/values`, {
        headers: authHeader,
      })
      .then((response) => {
        const values = Array.isArray(response.data)
          ? response.data
          : response.data.codeValues || [];
        SetIsdvalue(values);
        // alert("isd value get")
      })
      .catch((err) => {
        console.log("error in isd fetching:", err?.response.data);
        toast.error("error in isd fetching");
      });
  }, []);

  // Build timezone list with UTC offset + Country//city.
  useEffect(() => {
    const zones =
      typeof Intl.supportedValuesOf === "function"
        ? Intl.supportedValuesOf("timeZone")
        : [];

    const now = new Date();
    let list = zones
      .map((zone) => {
        try {
          const offsetMin = getTimeZoneOffsetMinutes(zone, now);
          if (!Number.isFinite(offsetMin)) return null;

          const { country, cityLower } = getTimeZoneCountryAndCity(zone, now);
          return {
            zone,
            label: `${formatGMTOffset(offsetMin)} (${country}//${cityLower})`,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    if (!list.length) {
      // Fallback if the browser doesn't expose the full IANA timezone list.
      const fallbackZone = input.timezone || "Etc/UTC";
      const offsetMin = getTimeZoneOffsetMinutes(fallbackZone, now);
      const { country, cityLower } = getTimeZoneCountryAndCity(
        fallbackZone,
        now,
      );
      list = [
        {
          zone: fallbackZone,
          label: `${formatGMTOffset(offsetMin)} (${country}//${cityLower})`,
        },
      ];
    }

    // Sort by label for predictable UX.
    list.sort((a, b) => a.label.localeCompare(b.label));
    setTimezoneOptions(list);
  }, []);

  // If current timezone isn't available in the dropdown list, pick the first option.
  useEffect(() => {
    if (!timezoneOptions.length) return;
    const exists = timezoneOptions.some((t) => t.zone === input.timezone);
    if (exists) return;

    const chosen = timezoneOptions[0].zone;
    setInput((prev) => ({
      ...prev,
      timezone: chosen,
      timezoneDateTime: getDateTimeForTimeZone(chosen),
    }));
  }, [timezoneOptions]);

  const handleTimezoneChange = (e) => {
    const value = e.target.value; // IANA timezone string, e.g. "Asia/Kolkata"
    setInput((prev) => ({
      ...prev,
      timezone: value,
      timezoneDateTime: value ? getDateTimeForTimeZone(value) : "",
    }));
  };

  // Auto-update date/time for the selected timezone.
  useEffect(() => {
    if (!input.timezone) return;

    const update = () => {
      setInput((prev) => ({
        ...prev,
        timezoneDateTime: getDateTimeForTimeZone(prev.timezone),
      }));
    };

    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [input.timezone]);

  //..gender feching..........................................................................

  useEffect(() => {
    axios
      .get(`${serverUrl}/master/code?name=gender/values`, {
        headers: authHeader,
      })
      .then((response) => {
        const values = Array.isArray(response.data)
          ? response.data
          : response.data.codeValues || [];
        setGender(values);
      })
      .catch((err) => {
        console.log("errors", err?.response?.data);
        toast.error("error in gender fetching");
      });
  }, []);

  useEffect(() => {
    axios
      .get(`${serverUrl}/master/code?name=qualification/values`, {
        headers: authHeader,
      })
      .then((response) => {
        const values = Array.isArray(response.data)
          ? response.data
          : response.data.codeValues || [];
        setQualification(values);
      })
      .catch((err) => {
        console.log("errors", err?.response?.data);
        toast.error("error in qualification fetching");
      });
  }, []);

  //.............onchnage on bussiness to get buid...........

  /// input onChange...................................

  const handleInput = (e) => {
    const { name, value } = e.target;

    const updatedInput = { ...input, [name]: value };
    setInput(updatedInput);
    // sessionStorage.setItem("pearsonData", JSON.stringify(updatedInput));
  };

  //  restores form data when coming back from address page.

  useEffect(() => {
    if (location?.state?.employeeData) {
      setInput(location?.state?.employeeData);
    }

    if (location.state?.addressData) {
      setAddressData(location?.state?.addressData);
      console.log("address data", location?.state?.addressData);
    }

    if (location?.state?.employeeId) {
      setCreatedEmpId(location.state.employeeId); // ⭐ restore employee id
    }

    // / 🔥 ADD THIS
    window.history.replaceState({}, document.title);
  }, [location.state]);

  const validateForm = () => {
    let temp = {};

    if (!input.firstName?.trim()) temp.firstName = "First Name is required";

    // if (!input.middleName?.trim()) temp.middleName = "Middle Name is required";

    if (!input.lastName?.trim()) temp.lastName = "Last Name is required";

    if (!input.gender) temp.gender = "Gender is required";

    if (!input.dob) temp.dob = "Date of birth is required";

    if (!input.isdCode) temp.isdCode = "ISD code is required";

    if (!input.phone) {
      temp.phone = "Phone number is required";
    } else if (!/^[0-9]{6,15}$/.test(input.phone)) {
      temp.phone = "Invalid phone number";
    }

    if (!input.email) {
      temp.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(input.email)) {
      temp.email = "Invalid email format";
    }

    if (!input.qualification) temp.qualification = "Qualification is required";

    if (!input.experience) {
      temp.experience = "Experience is required";
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  //  pearson saving...................................................

  const saveEmployee = async (e) => {
    console.log("address from address tab", addressData);

    if (!validateForm()) {
      toast.warning("Please fix validation errors");
      return;
    }
    e.preventDefault();

    const finalQualification =
      input.qualification === "Others"
        ? input.customQualification
        : input.qualification;

    // Keep timezone fields as part of the employee payload.

    try {
      let employeeResponse;

      // CREATE EMPLOYEE DIRECTLY.........................................

      let employeeId = createdEmpId; // 🔥 use existing id

      // 🔥 Only create employee if not already created
      if (!employeeId) {
        const employeeResponse = await axios.post(
          `${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}/employees`,
          { ...input, qualification: finalQualification },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        employeeId =
          employeeResponse.data.empdId || employeeResponse.data.empId;
        setCreatedEmpId(employeeId); // 🔥 store id

        toast.success("Employee saved successfully");
        setUserId(employeeResponse.data.empId);
        setEmployeeSaved(true);
      }

      // ADDRESS (OPTIONAL).........................................

      let addressResponse = null;

      // ADDRESS OPTIONAL
      if (!addressData || Object.keys(addressData).length === 0) {
        const addAddress = window.confirm("Do you want to add address?");

        if (addAddress) {
          navigate("/employee/bussiness/address", {
            state: {
              employeeData: input,
              addressData: addressData,
              employeeId: employeeId,
            },
          });
        } else {
          setInput(emptyEmployee);
          // token ? setTimeout(()=>{navigate("")},800) : setTimeout(()=>{navigate("/enterprise")},800)
          //    setTimeout(() => navigate("/enterprise"), 800);
        }

        return;
      }

      addressResponse = await axios.post(
        `${serverUrl}/addresses`,
        addressData,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {},
      );

      toast.success("address saved sucessfully");

      const isDraftStage = !eid;

      const linkAddress = {
        addressId: addressResponse.data.id,
        entity: "PersonalManagement",

        entityId: employeeId,
      };
      console.log("LINK ADDRESS DATA:", linkAddress);

      await axios.put(
        `${serverUrl}/addresses/link`,
        linkAddress,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {},
      );

      toast.success("Address linked successfully");

      setInput(emptyEmployee);
      setAddressData({});
      setCreatedEmpId(null);
      // setTimeout(()=>{
      //       navigate("/enterprise")
      //     },800)
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("RESPONSE:", error?.response);
      console.log("DATA:", error?.response?.data);

      if (error?.response?.status === 409) {
        setErrors((prev) => ({ ...prev, email: "Email already exists" }));
        return;
      }

      toast.error("Error saving and linking employee");
    }
  };

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown}>
      <LeadDashNav />
      {/* <h1>Add Employeee</h1> */}
      <div className="panel">
        <button id="employeeId">Employee</button>
        <button
          id="addresIdOfEmployee"
          onClick={() => {
            navigate("/employee/bussiness/address", {
              state: {
                employeeData: input,
                addressData: addressData,
                employeeId: createdEmpId,
              },
            });
          }}
        >
          Address
        </button>
      </div>{" "}
      <br></br>
      <form className="PersonalForm">
        <label className="enterprise-name">Enterprise: {ename}</label> <br></br>
        <label className="label-contact">Business Unit</label> <br></br>
        {bussinessunit.length > 0 && (
          <input
            className="input-employee"
            placeholder="bussiness"
            value={bussinessunit[0]?.name || ""}
            readOnly
          />
        )}
        {/* <label className='name-enterprise'>Enterprise</label> */}
        {errors.firstName && <p className="error">{errors.firstName}</p>}
        <input
          className="input-employee"
          placeholder="First Name"
          name="firstName"
          onChange={handleInput}
          value={input.firstName || ""}
        ></input>{" "}
        <br></br>
        {/* {errors.middleName && <p className="error">{errors.middleName}</p>}  */}
        <input
          className="input-employee"
          placeholder="Middle Name"
          name="middleName"
          onChange={handleInput}
          value={input.middleName || ""}
        ></input>{" "}
        <br></br>
        {errors.lastName && <p className="error">{errors.lastName}</p>}
        <input
          className="input-employee"
          placeholder="Last Name"
          name="lastName"
          onChange={handleInput}
          value={input.lastName || ""}
        ></input>{" "}
        <br></br>
        {errors.gender && <p className="error">{errors.gender}</p>}
        {gender && (
          <select
            className="input-employee"
            onChange={handleInput}
            name="gender"
            value={input.gender || ""}
          >
            <option>-----Select Gender----</option>
            {gender.map((g) => (
              <option key={g.id} value={g.storeValue}>
                {g.codeValue}
              </option>
            ))}
          </select>
        )}{" "}
        <br></br>
        {errors.dob && <p className="error">{errors.dob}</p>}
        <input
          type="date"
          name="dob"
          className="input-employee"
          value={input.dob || ""}
          onChange={handleInput}
        />{" "}
        <br></br>
        <select
          className="input-employee"
          name="timezone"
          value={input.timezone || ""}
          onChange={handleTimezoneChange}
        >
          <option value="">-- Select Timezone --</option>
          {timezoneOptions.map((tz) => (
            <option key={tz.zone} value={tz.zone}>
              {tz.label}
            </option>
          ))}
        </select>{" "}
        <br></br>
        <input
          type="datetime-local"
          name="timezoneDateTime"
          className="input-employee"
          value={input.timezoneDateTime || ""}
          readOnly
        />{" "}
        <br></br>
        {/* <label className='name-enterprise'>Description</label> */}
        {/* <label className='name-enterprise'>Industry</label> */}
        {/* <input className='input-enterprise' placeholder='Date of Birth' name='dob' onChange={handleInput}></input> <br></br> <br></br> */}
        {errors.isdValue && <p className="error">{errors.isdValue}</p>}
        {isdvalue && (
          <div>
            {/* <label className='name-enterprise'>ISD-Code</label> */}

            <select
              name="isdCode"
              className="input-employee"
              onChange={handleInput}
              value={input.isdCode || ""}
            >
              <option value="">-- Select ISD Code --</option>
              {isdvalue.map((d) => (
                <option
                  key={d.id}
                  value={d.storeValue}
                  className="input-enterprise"
                >
                  {d.codeValue}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* <label className='name-enterprise'>Contact-Email</label> */}
        {errors.phone && <p className="error">{errors.phone}</p>}
        <input
          className="input-employee"
          placeholder="Phone"
          name="phone"
          value={input.phone || ""}
          onChange={handleInput}
        ></input>{" "}
        <br></br>
        {errors.email && <p className="error">{errors.email}</p>}
        <input
          className="input-employee"
          placeholder=" E-mail"
          name="email"
          value={input.email || ""}
          onChange={handleInput}
        ></input>{" "}
        <br></br>
        {errors.qualification && (
          <p className="error">{errors.qualification}</p>
        )}
        {qualification && (
          <select
            className="input-employee"
            onChange={handleInput}
            name="qualification"
            value={input.qualification || ""}
          >
            <option>----Qualification---------</option>

            {qualification.map((q) => (
              <option key={q.id} value={q.storeValue}>
                {q.codeValue}
              </option>
            ))}
          </select>
        )}
        {input.qualification === "Others" && (
          <input
            type="text"
            className="input-employee"
            style={{
              border: "2px solid grey",
              borderRadius: "5px",
              height: "40px",
            }}
            placeholder="Enter Qualification"
            onChange={handleInput}
            name="customQualification"
            value={input.customQualification || ""}
          />
        )}
        <br></br>
        {errors.experience && <p className="error">{errors.experience}</p>}
        <input
          className="input-employee"
          placeholder="Experience"
          value={input.experience || ""}
          name="experience"
          onChange={handleInput}
        ></input>{" "}
        <br></br>
        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}
        <button type="button" onClick={saveEmployee} id="saveEmployee">
          Save
        </button>{" "}
        <br></br>
        <button
          type="button"
          onClick={() => navigate("/person/review")}
          id="reviewPerson"
          disabled={employeExist && !createdEmpId}
        >
          Review
        </button>
        <button
          onClick={() => navigate("/assign/territory")}
          id="assignTerritory"
          disabled={employeExist && !createdEmpId}
        >
          Assign Territory
        </button>
        <button
          onClick={() => navigate("/assign/role")}
          id="assignRole"
          disabled={employeExist && !createdEmpId}
        >
          Role Assign
        </button>
      </form>
    </div>
  );
};

export default PearsonalBussiness;
