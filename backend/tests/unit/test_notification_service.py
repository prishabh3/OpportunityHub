from unittest.mock import AsyncMock, MagicMock

from app.application.services.notification_service import generate_deadline_reminders
from app.infrastructure.db.models.opportunity import Opportunity


async def test_reminders_skip_opportunity_without_deadline() -> None:
    result = MagicMock()
    result.all.return_value = [("user-id", Opportunity(deadline_at=None))]
    session = AsyncMock()
    session.add = MagicMock()
    session.execute.return_value = result

    assert await generate_deadline_reminders(session) == 0
    session.get.assert_not_called()
    session.add.assert_not_called()
