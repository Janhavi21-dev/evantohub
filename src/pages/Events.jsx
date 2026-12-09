import { useState, useMemo, useEffect } from "react";
import { Plus, Search, Filter, Calendar } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import EventFormModal from "../components/modals/EventFormModal";
import EventDetailsPage from "./EventDetails";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_EVENTS, INITIAL_BUSINESSES } from "../data/mockData";

const EVENT_TABS = ["All Events", "Upcoming", "Ongoing", "Completed"];

export default function EventsPage({ initialSelectedEvent = null, onClearInitialEvent }) {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [activeTab, setActiveTab] = useState("All Events");
  const [search, setSearch] = useState("");
  const [sortLatest, setSortLatest] = useState(true);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(
    initialSelectedEvent?.id || null
  );

  useEffect(() => {
    if (initialSelectedEvent?.id) {
      setSelectedEventId(initialSelectedEvent.id);
    }
  }, [initialSelectedEvent]);

  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((ev) => {
        const matchTab = activeTab === "All Events" || ev.status === activeTab;
        const matchQuery =
          !q ||
          ev.id.toLowerCase().includes(q) ||
          ev.name.toLowerCase().includes(q) ||
          ev.client.toLowerCase().includes(q) ||
          ev.venue.toLowerCase().includes(q);
        return matchTab && matchQuery;
      })
      .sort((a, b) =>
        sortLatest ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id)
      );
  }, [events, activeTab, search, sortLatest]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedEventId) || null,
    [events, selectedEventId]
  );

  const handleSaveEvent = (payload) => {
    const nextId = `EV-${26025 + events.length}`;
    setEvents((prev) => [
      {
        id: nextId,
        assigned: 0,
        ...payload,
      },
      ...prev,
    ]);
    setModalOpen(false);
  };

  const handleUpdateEvent = (updated) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === updated.id ? { ...ev, ...updated } : ev))
    );
  };

  // Show full 5-tab Event Details view when an event is clicked
  if (selectedEvent) {
    return (
      <EventDetailsPage
        event={selectedEvent}
        onBack={() => {
          setSelectedEventId(null);
          if (typeof onClearInitialEvent === "function") onClearInitialEvent();
        }}
        onUpdateEvent={handleUpdateEvent}
      />
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">Events</h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Plan, staff and monitor every event from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Create event
        </button>
      </div>

      {/* Main Events Table Card with Segmented Tabs */}
      <div className="eh-card overflow-hidden">
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="inline-flex items-center bg-[#F4F4F9] p-1 rounded-xl self-start overflow-x-auto max-w-full">
            {EVENT_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? "bg-white text-[#11121A] shadow-sm"
                    : "text-[#7c8094] hover:text-[#11121A]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search events..."
                className="eh-input pl-10 py-2 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setSortLatest((v) => !v)}
              className="eh-btn-secondary py-2 text-xs shrink-0"
              title="Toggle sort order"
            >
              <Filter className="w-3.5 h-3.5" />
              Filters
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Event Name</th>
                <th>Client</th>
                <th>Event Date</th>
                <th>Venue</th>
                <th>Assigned</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-sm text-[#8C90A4]">
                    No events found.
                  </td>
                </tr>
              ) : (
                paginated.map((ev) => (
                  <tr
                    key={ev.id}
                    onClick={() => setSelectedEventId(ev.id)}
                    className="cursor-pointer"
                  >
                    <td className="font-medium text-[#5B5E73]">{ev.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-[#F2EEFF] text-[#5E3CE8] flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4" strokeWidth={1.9} />
                        </span>
                        <span className="font-semibold text-[#11121A]">{ev.name}</span>
                      </div>
                    </td>
                    <td>{ev.client}</td>
                    <td>{ev.date}</td>
                    <td>{ev.venue}</td>
                    <td>
                      <span className="font-bold text-[#11121A]">{ev.assigned}</span>
                      <span className="text-[#8C90A4]"> / {ev.required}</span>
                    </td>
                    <td>
                      <StatusBadge status={ev.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEventId(ev.id);
                        }}
                        className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationBar
          currentPage={page}
          totalItems={filtered.length}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      </div>

      <EventFormModal
        open={modalOpen}
        businessOptions={INITIAL_BUSINESSES.map((b) => b.name)}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveEvent}
      />
    </div>
  );
}
