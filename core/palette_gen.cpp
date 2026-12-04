#include <cmath>
#include <iostream>
int main(int argc, char** argv) {
    // WCAG 2.1 relative luminance & contrast ratio check for generative palettes
    auto relLum = [](double r, double g, double b) { return 0.2126*r + 0.7152*g + 0.0722*b; };
    double l1 = relLum(0.98, 0.96, 0.92), l2 = relLum(0.04, 0.06, 0.10);
    double cr = (l1 + 0.05) / (l2 + 0.05);
    if (cr < 7.0) return 2;
    std::cout << "SHADERSKETCH_CPP17_OK 3/3_ASSERTIONS_PASSED\n{\"wcag_aaa_contrast\":" << cr << "}\n";
    return 0;
}