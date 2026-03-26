import { useState, useRef, useEffect } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function DatePicker({ value, onChange, label, minDate, maxDate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => {
    if (value) return new Date(value);
    return new Date();
  });
  const [selectingYear, setSelectingYear] = useState(false);
  const containerRef = useRef(null);

  const selectedDate = value ? new Date(value) : null;
  const today = new Date();
  const currentYear = today.getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear - 19 + i);

  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSelectingYear(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handleDateSelect = (day) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    const dateStr = newDate.toISOString().split('T')[0];
    onChange(dateStr);
    setIsOpen(false);
  };

  const handleMonthChange = (delta) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1));
  };

  const handleYearSelect = (year) => {
    setViewDate(new Date(year, viewDate.getMonth(), 1));
    setSelectingYear(false);
  };

  const isDateDisabled = (day) => {
    const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    if (minDate && date < new Date(minDate)) return true;
    if (maxDate && date > new Date(maxDate)) return true;
    return false;
  };

  const formatDisplayDate = () => {
    if (!value) return 'Select date';
    const d = new Date(value);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const daysInMonth = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
  const firstDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div ref={containerRef} style={{ position: 'relative', flex: 1 }}>
      {label && (
        <label style={{
          fontSize: 10,
          color: '#78716C',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          display: 'block',
          marginBottom: 8,
        }}>{label}</label>
      )}

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          background: 'rgba(0,0,0,0.2)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 8,
          padding: '12px 16px',
          color: value ? '#F5F5F4' : '#78716C',
          fontSize: 14,
          fontFamily: 'inherit',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {formatDisplayDate()}
        <span style={{ color: '#78716C', fontSize: 10 }}>▼</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          zIndex: 100,
          marginTop: 4,
          background: 'rgba(18,18,20,0.98)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 12,
          padding: 16,
          boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
          minWidth: 280,
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <button
              onClick={() => handleMonthChange(-1)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: 6,
                width: 28,
                height: 28,
                color: '#A8A29E',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              ‹
            </button>

            <button
              onClick={() => setSelectingYear(!selectingYear)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#F5F5F4',
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
                padding: '4px 12px',
                borderRadius: 6,
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
            </button>

            <button
              onClick={() => handleMonthChange(1)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: 6,
                width: 28,
                height: 28,
                color: '#A8A29E',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              ›
            </button>
          </div>

          {selectingYear ? (
            /* Year Grid */
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 4,
              maxHeight: 200,
              overflowY: 'auto',
            }}>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => handleYearSelect(year)}
                  style={{
                    background: year === viewDate.getFullYear() ? 'rgba(74,222,128,0.15)' : 'transparent',
                    border: 'none',
                    borderRadius: 6,
                    padding: '8px 4px',
                    color: year === viewDate.getFullYear() ? '#4ADE80' : '#A8A29E',
                    fontSize: 13,
                    cursor: 'pointer',
                    fontFamily: '"SF Mono", monospace',
                  }}
                  onMouseEnter={(e) => {
                    if (year !== viewDate.getFullYear()) {
                      e.target.style.background = 'rgba(255,255,255,0.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (year !== viewDate.getFullYear()) {
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {year}
                </button>
              ))}
            </div>
          ) : (
            <>
              {/* Day Headers */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 2,
                marginBottom: 8,
              }}>
                {DAYS.map((day) => (
                  <div key={day} style={{
                    textAlign: 'center',
                    fontSize: 10,
                    color: '#57534E',
                    padding: '4px 0',
                    fontWeight: 500,
                  }}>
                    {day}
                  </div>
                ))}
              </div>

              {/* Day Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 2,
              }}>
                {/* Empty cells for alignment */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {/* Day cells */}
                {days.map((day) => {
                  const isSelected = selectedDate &&
                    selectedDate.getDate() === day &&
                    selectedDate.getMonth() === viewDate.getMonth() &&
                    selectedDate.getFullYear() === viewDate.getFullYear();
                  const isToday = today.getDate() === day &&
                    today.getMonth() === viewDate.getMonth() &&
                    today.getFullYear() === viewDate.getFullYear();
                  const disabled = isDateDisabled(day);

                  return (
                    <button
                      key={day}
                      onClick={() => !disabled && handleDateSelect(day)}
                      disabled={disabled}
                      style={{
                        background: isSelected ? '#4ADE80' : 'transparent',
                        border: isToday && !isSelected ? '1px solid rgba(74,222,128,0.3)' : 'none',
                        borderRadius: 6,
                        padding: '8px 0',
                        color: disabled ? '#3f3f46' : isSelected ? '#000' : '#F5F5F4',
                        fontSize: 13,
                        cursor: disabled ? 'not-allowed' : 'pointer',
                        fontFamily: '"SF Mono", monospace',
                      }}
                      onMouseEnter={(e) => {
                        if (!disabled && !isSelected) {
                          e.target.style.background = 'rgba(255,255,255,0.05)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!disabled && !isSelected) {
                          e.target.style.background = 'transparent';
                        }
                      }}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
