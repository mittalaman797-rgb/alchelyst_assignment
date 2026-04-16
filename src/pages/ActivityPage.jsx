import { useState } from "react";
import data from "../data/activityData.json";

import Topbar from "../components/layout/Topbar";
import FilterBar from "../components/layout/FilterBar";

import NavWorkflowsPanel from "../components/panels/NavWorkflowsPanel";
import OtherWorkflowsPanel from "../components/panels/OtherWorkflowsPanel";
import CapitalEventsPanel from "../components/panels/CapitalEventsPanel";
import ReportsPanel from "../components/panels/ReportsPanel";
import PaymentsPanel from "../components/panels/PaymentsPanel";

import Modal from "../components/modal/Modal";

export default function ActivityPage() {
  const [activeTab, setActiveTab] = useState("activity");
  const [activeChip, setActiveChip] = useState("all");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const show = (section) => activeChip === "all" || activeChip === section;

  return (
    <>
      <Topbar
        navTabs={data.navTabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={data.meta.user}
        date={data.meta.date}
      />

      <FilterBar
        chips={data.filterChips}
        activeChip={activeChip}
        setActiveChip={setActiveChip}
        search={search}
        setSearch={setSearch}
      />

      <main className="ac-main">
        {show("workflows") && <NavWorkflowsPanel data={data.navWorkflows} onRowClick={setModal} />}
        {show("workflows") && <OtherWorkflowsPanel data={data.otherWorkflows} />}
        {show("capital") && <CapitalEventsPanel data={data.capitalEvents} />}
        {show("reports") && <ReportsPanel data={data.reports} />}
        {show("payments") && <PaymentsPanel data={data.payments} />}
      </main>

      {modal && <Modal data={modal} onClose={() => setModal(null)} />}
    </>
  );
}