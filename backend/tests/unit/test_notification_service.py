from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

from app.application.services.notification_service import generate_deadline_reminders


async def test_generate_deadline_reminders_skips_missing_deadline() -> None:
    result = Mock()
    result.all.return_value = [("user-id", SimpleNamespace(deadline_at=None))]
    session = Mock()
    session.execute = AsyncMock(return_value=result)
    session.get = AsyncMock()
    session.add = Mock()
    session.commit = AsyncMock()

    assert await generate_deadline_reminders(session) == 0

    session.get.assert_not_awaited()
    session.add.assert_not_called()
    session.commit.assert_awaited_once()
