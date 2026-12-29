import io
import unittest

from fastapi import HTTPException
from PIL import Image

from app import validate_path, app


class AssetUploaderValidationTests(unittest.TestCase):
    def test_accepts_asset_webp_path(self):
        self.assertEqual(
            validate_path("assets/backgrounds/chapter01/forest_entry/distant/test.webp"),
            "assets/backgrounds/chapter01/forest_entry/distant/test.webp",
        )

    def test_rejects_path_outside_assets(self):
        with self.assertRaises(HTTPException):
            validate_path("docs/test.png")

    def test_rejects_parent_traversal(self):
        with self.assertRaises(HTTPException):
            validate_path("assets/../secret.png")

    def test_rejects_unsupported_extension(self):
        with self.assertRaises(HTTPException):
            validate_path("assets/test.svg")

    def test_accepts_only_safe_relative_paths(self):
        with self.assertRaises(HTTPException):
            validate_path("/assets/test.png")


if __name__ == "__main__":
    unittest.main()
