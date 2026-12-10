import { useState } from 'react'
import HolidayCard from '../HolidayCard/HolidayCard.jsx'
import NothingFound from '../NothingFound/NothingFound.jsx'
import './HolidayList.css'

// Lista de cartões de datas. Usada no mês (todas as datas) e no ano
// (de pageSize em pageSize, com o botão "Mostrar mais").
function HolidayList({ holidays, emptyText, onCreateMessage, pageSize = 0, isGrid = false }) {
  const [visibleCount, setVisibleCount] = useState(pageSize)

  if (holidays.length === 0) return <NothingFound text={emptyText} />

  const visible = pageSize > 0 ? holidays.slice(0, visibleCount) : holidays
  const hasMore = visible.length < holidays.length

  return (
    <div className="holiday-list">
      <ul className={isGrid ? 'holiday-list__items holiday-list__items_grid' : 'holiday-list__items'}>
        {visible.map((holiday) => (
          <HolidayCard key={holiday.id} holiday={holiday} onCreateMessage={onCreateMessage} />
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className="holiday-list__more"
          onClick={() => setVisibleCount(visibleCount + pageSize)}
        >
          Mostrar mais
        </button>
      )}
    </div>
  )
}

export default HolidayList
