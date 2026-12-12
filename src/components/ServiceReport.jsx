import { useEffect } from "react";
import "../serviceReport.css";
import uepLogo from "../images/uep-logo.png";

// 24-hour time to 12-hour time without AM/PM.
const fmt = (time) => {
  if (!time) return "";

  const [h, m] = time.split(":");

  return `${(+h % 12) || 12}:${m}`;
};

const NBSP = "\u00A0";

// Name/position with bold underlined text or blank space.
const Fill = ({ v, width = 26 }) => (
  <span className="sr-fill">
    {v?.trim() || NBSP.repeat(width)}
  </span>
);

export default function ServiceReport({
  month,
  rows = [],
  details = {},
  totalDays = 0,
  totalHours = "",
}) {
  const monthName = month
    .toLocaleString("en", { month: "long" })
    .toUpperCase();

  const year = month.getFullYear();

  const daysInMonth = new Date(
    year,
    month.getMonth() + 1,
    0
  ).getDate();

  const byDay = new Map(
    rows.map((item) => [item.day, item.row])
  );

  const {
    name = "",
    position = "",
    college = "",
    dean = "",
  } = details || {};

  // Avoid printing "hrs hrs" if hrs() already includes the unit.
  const formattedHours = String(totalHours || "")
    .replace(/\s*(hrs?|hours?)$/i, "")
    .trim();

  // Browser "Save as PDF" uses the document title as the suggested filename.
  // Required format: DTRMonthYear-LastnameFirstname (e.g. DTRDecember2026-NazaMark)
  useEffect(() => {
    const nameParts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const firstName = nameParts[0] || "Employee";
    const lastName = nameParts.length > 1
      ? nameParts[nameParts.length - 1]
      : "Employee";

    const titleCase = (value) =>
      value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

    const safeFirstName = titleCase(firstName).replace(/[^A-Za-z0-9-]/g, "");
    const safeLastName = titleCase(lastName).replace(/[^A-Za-z0-9-]/g, "");
    const monthYear = month.toLocaleString("en", { month: "long" }) + year;

    document.title = `DTR${monthYear}-${safeLastName}${safeFirstName}`;
  }, [month, year, name]);

  return (
    <section className="service-report" aria-hidden="true">

      {/* LETTERHEAD */}
      <table className="sr-head">
        <tbody>
          <tr>
            <td className="sr-logo">
              <img src={uepLogo} alt="logo" />
            </td>

            <td className="sr-center">
              <div>Republic of the Philippines</div>

              <div>
                <b>UNIVERSITY OF EASTERN PHILIPPINES</b>
              </div>

              <div>
                University Town, Northern Samar, Philippines
              </div>

              <div>
                Web: http://uep.edu.ph; Email:{" "}
                <u>uepnsofficial@gmail.com</u>
              </div>

              <div className="sr-title">
                SERVICE REPORT
              </div>

              <div className="sr-sub">
                For the month of{" "}
                <b className="sr-month">{monthName}</b>{" "}
                <b className="sr-year">{year}</b>
              </div>
            </td>

            <td className="sr-claim">
              <div>CRN: ___________________</div>

              <div className="sr-claimfor">
                <i>Claim for:</i>
              </div>

              <div>___ Salary</div>
              <div>___ Overtime</div>
              <div>___ Excess Load</div>
              <div className="sr-indent">___ Honorarium</div>

              <div className="sr-indent">
                ___ Vacation Service Credits
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* OFFICIAL HOURS */}
      <div className="sr-hours">
        <div>
          Official hours for arrival and departure:
        </div>

        <div className="sr-lines">
          <div>
            Regular days: Morning 7:00 – 11:30 Afternoon
            1:00 – 5:00 &nbsp; Evening __________
          </div>

          <div>
            Weekends : &nbsp; Morning __________
            Afternoon __________ Evening __________
          </div>
        </div>
      </div>

      {/* CERTIFICATION */}
      <p className="sr-cert">
        I, <Fill v={name} /> hereby certify on my honor
        and official oath that the following is a true and
        correct report of services I have rendered as{" "}
        <Fill v={position} width={18} /> assigned at the{" "}
        <Fill v={college} width={20} /> for the month
        above-indicated.
      </p>

      <p className="sr-cert">
        I further certify that my absences due to leave
        and/or travel are official per attached copy of
        approved leave, travel order/s, vehicle trip
        ticket/s, and/or certificate/s of appearance.
      </p>

      {/* DAILY ATTENDANCE TABLE */}
      <table className="sr-table">
        <colgroup>
          {/* Column proportions matched to the UEP Word form */}
          <col style={{ width: "6%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "8.8%" }} />
          <col style={{ width: "6.3%" }} />
          <col style={{ width: "6.3%" }} />
          <col style={{ width: "6.3%" }} />
          <col style={{ width: "6.3%" }} />
          <col style={{ width: "16%" }} />
        </colgroup>

        <thead>
          <tr>
            <th rowSpan={2}>DAY</th>

            <th colSpan={2}>MORNING</th>
            <th colSpan={2}>AFTERNOON</th>
            <th colSpan={2}>EVENING</th>

            <th colSpan={2} className="sr-small">
              TARDY
            </th>

            <th colSpan={2} className="sr-small">
              UNDERTIME
            </th>

            <th rowSpan={2}>
              REMARKS

              <div
                style={{
                  fontWeight: 400,
                  fontSize: "8pt",
                }}
              >
                (Leave/Travel/Others)
              </div>
            </th>
          </tr>

          <tr className="sr-subhead">
            {[
              "Arrival",
              "Departure",
              "Arrival",
              "Departure",
              "Arrival",
              "Departure",
              "Hours",
              "Mins",
              "Hours",
              "Mins",
            ].map((heading, i) => (
              <th key={i}>{heading}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {/* The official UEP Service Report provides rows 1 through 31. */}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const r = byDay.get(day);

            return (
              <tr key={day}>
                <td className="sr-day">{day}</td>

                <td>{fmt(r?.am_in)}</td>
                <td>{fmt(r?.am_out)}</td>

                <td>{fmt(r?.pm_in)}</td>
                <td>{fmt(r?.pm_out)}</td>

                {/* EVENING */}
                <td></td>
                <td></td>

                {/* TARDY */}
                <td></td>
                <td></td>

                {/* UNDERTIME */}
                <td></td>
                <td></td>

                {/* REMARKS */}
                <td className="sr-rem">
                  {r?.remarks || ""}
                </td>
              </tr>
            );
          })}

          {/* TOTAL */}
          <tr>
            <td className="sr-total">
              TOTAL
            </td>

            <td colSpan={6} className="sr-rendered">
              No. of Days/Hours of Services Rendered:{" "}

              {totalDays > 0 ? (
                <b>
                  {totalDays} day
                  {totalDays === 1 ? "" : "s"}
                  {" / "}
                  {formattedHours} hrs
                </b>
              ) : (
                "___________"
              )}
            </td>

            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>

      {/* SUBMISSION */}
      <p className="sr-submit">
        Submitted this _____ day of ______________________________
        at the University of Eastern Philippines, University Town,
        Northern Samar.
      </p>

      {/* SIGNATURES */}
      <table className="sr-sign">
        <tbody>
          <tr>
            <td>
              <div>Prepared and Submitted by:</div>

              <div className="sr-gap" />

              <div className="sr-name">
                <Fill v={name} width={28} />
              </div>

              <div className="sr-cap">
                Signature over Printed Name
              </div>
            </td>

            <td>
              <div>
                Verified as to prescribed office hours:
              </div>

              <div className="sr-gap" />

              <div className="sr-name">
                <Fill v={dean} width={28} />
              </div>

              <div className="sr-cap">
                Dean
                {college?.trim()
                  ? `, ${college.trim()}`
                  : ""}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* DOCUMENT CONTROL FOOTER */}
      <table className="sr-foot">
        <tbody>
          <tr>
            <td>
              DOCUMENT NO.: <b>UEP-HRMO-FM-061</b>
            </td>

            <td>
              REVISION NO.: <b>00</b>
            </td>

            <td>
              EFFECTIVITY DATE:{" "}
              <b>SEPTEMBER 12, 2022</b>
            </td>
          </tr>
        </tbody>
      </table>

    </section>
  );
}